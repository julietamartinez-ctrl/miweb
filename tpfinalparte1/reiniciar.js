function reiniciar(){
  fondo = loadImage('assets/fondoferia.png');

  for (let i = 0; i < 9; i++) {
    imagenesdeshagy[i] = loadImage('assets/shagy' + (i + 1) + '.png');
  }

  for (let i = 0; i < 8; i++) {
    imagenesdevelma[i] = loadImage('assets/velma' + (i + 1) + '.png');
  }

  for (let i = 0; i < 9; i++) {
    imagenesscoby[i] = loadImage('assets/scoby' + (i + 1) + '.png');
  }

  imagenesfred[0] = loadImage('assets/fredquieto.png');
  imagenesdaphne[0] = loadImage('assets/daphnequieta.png');

  musicaCirco = loadSound('assets/musicaCirco.mp3');
  musicabosque = loadSound('assets/musicabosque.mp3');

  fondobosque = loadImage('assets/bosque.png');
  fondoCabana = loadImage('assets/cabana.png');

 
}
