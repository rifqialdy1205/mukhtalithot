const DATA_MUWAJJAH = {
  shughro: [],
  kubro: [],
  natijah: []
};

function getMuwajjahahShughro(shughro, kubro, natijah) {
  if (!shughro) return "";
  return shughro;
}

function getMuwajjahahKubro(shughro, kubro, natijah) {
  if (!kubro) return "";
  return kubro;
}

function getMuwajjahahNatijah(shughro, kubro, natijah) {
  if (!natijah) return "";
  return natijah;
}

function getMuwajjahahFinal(shughro, kubro, natijah) {
  return {
    shughro: getMuwajjahahShughro(shughro, kubro, natijah),
    kubro: getMuwajjahahKubro(shughro, kubro, natijah),
    natijah: getMuwajjahahNatijah(shughro, kubro, natijah)
  };
}
