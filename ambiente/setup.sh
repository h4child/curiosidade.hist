#!/bin/sh
# Prepara o ambiente de produção de vídeos StickViral num container novo.
# Uso:  sh ambiente/setup.sh            (cria /work/sv, ~3 min)
# A skill é licenciada e NÃO fica neste repositório público: o zip fica na pasta
# privada do projeto (/mnt/project-files/stickviral/STICKVIRAL_1.zip).
set -e
WS=${SV_WS:-/work/sv}
ZIP=${SV_ZIP:-/mnt/project-files/stickviral/STICKVIRAL_1.zip}
HERE=$(cd "$(dirname "$0")" && pwd)
[ -f "$ZIP" ] || { echo "Falta $ZIP (zip da skill)"; exit 1; }
mkdir -p "$WS" /tmp/sv_zip /tmp/sv_plugin
unzip -q -o "$ZIP" -d /tmp/sv_zip
unzip -q -o /tmp/sv_zip/STICKVIRAL/STICKVIRAL.zip -d /tmp/sv_plugin
SK=/tmp/sv_plugin/STICKVIRAL/plugin/skills
cp /tmp/sv_zip/STICKVIRAL/STICKVIRAL_UPDATE_v2.1_RULES.md "$WS"/
cd "$WS"
cp "$SK/sz-setup/scripts/test-render/package.json" package.json
mkdir -p tools && cp -r "$SK/sz-setup/scripts/test-render" tools/
npm install --silent 2>&1 | tail -2
[ -d engine ] || node "$SK/sz-setup/scripts/install-engine.mjs" --font | tail -3
# Chrome sem GPU: o container roda como root e usa WebGL por software (SwiftShader)
cat > /tmp/chrome-ns.sh <<'EOS'
#!/bin/sh
CH=$(ls -d /opt/pw-browsers/chromium-*/chrome-linux64/chrome | head -1)
exec "$CH" --no-sandbox --disable-dev-shm-usage "$@"
EOS
chmod +x /tmp/chrome-ns.sh
sed -i "s/: \[\];\$/: ['--use-angle=vulkan','--enable-unsafe-swiftshader'];/" tools/render.mjs
# Voz offline (sem ElevenLabs): Piper via pip + vozes do GitHub
pip install -q piper-tts soundfile numpy 2>&1 | tail -1 || true
mkdir -p voices && cd voices
for v in vits-piper-pt_BR-faber-medium vits-piper-en_US-ryan-high; do
  [ -d $v ] || { curl -sL -o v.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/$v.tar.bz2 && tar xjf v.tar.bz2 && rm v.tar.bz2; }
done
cd "$WS"; cp "$HERE/gerar_voz.py" tools/gerar_voz.py
echo "OK. Use: export CHROME_PATH=/tmp/chrome-ns.sh; cd $WS"
