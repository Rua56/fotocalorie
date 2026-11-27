set -e
pip3 install -q pillow 2>&1 | tail -1 || true
curl -sSL -o pss.zip https://raw.githubusercontent.com/mrdbourke/pytorch-deep-learning/main/data/pizza_steak_sushi.zip
python3 -c "import zipfile;zipfile.ZipFile('pss.zip').extractall('pss')"
python3 extra.py && ls -la extra
