const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    showSongMenu:()=> ipcRenderer.send('show-song-menu'),
    closeApp: () => ipcRenderer.send('app:quit'),
    minimizeApp: ()=> ipcRenderer.send('app:minimize'),
    goToSecond:() => ipcRenderer.send('go-to-second'),
    goBack: ()=> ipcRenderer.send('go-back'),
    openPage:(page)=> ipcRenderer.send('open-new-page',page),
    goBackToSecond: ()=> ipcRenderer.send('go-back-to-second'),
    startTimer:()=> ipcRenderer.send("start-timer"),
    stopTimer:()=> ipcRenderer.send("stop-timer"),
    updateAudioTime: (time) => ipcRenderer.send('audio-time-update', time),
    onTimerUpdate:(callback)=> {
    ipcRenderer.removeAllListeners('timer-update');
    ipcRenderer.on('timer-update', (_event, time) => callback(time));
  },
    onTimerDone:(callback) => {
    ipcRenderer.removeAllListeners('timer-done');
    ipcRenderer.on('timer-done', () => callback());
  },

  onImageUpdate:(callback) =>{
    ipcRenderer.removeAllListeners('image-update');
    ipcRenderer.on('image-update', (_event, imagePath) => callback(imagePath));
  },

  onAaronImageUpdate: (callback) => {
        ipcRenderer.removeAllListeners('aaron-image-update');
        ipcRenderer.on('aaron-image-update', (_event, imagePath) => callback(imagePath));
    },
    onJulietteImageUpdate: (callback) => {
        ipcRenderer.removeAllListeners('juliette-image-update');
        ipcRenderer.on('juliette-image-update', (_event, imagePath) => callback(imagePath));
    },

    onKinjiImageUpdate: (callback) => {
        ipcRenderer.removeAllListeners('Kinji-image-update');
        ipcRenderer.on('Kinji-image-update', (_event, imagePath) => callback(imagePath));
    },

     onNazeeraImageUpdate: (callback) => {
        ipcRenderer.removeAllListeners('Nazeera-image-update');
        ipcRenderer.on('Nazeera-image-update', (_event, imagePath) => callback(imagePath));
    },

    playGlobalSong: (callback)=>  {
    ipcRenderer.removeAllListeners("play-song");
    ipcRenderer.on("play-song", (_event, songPath) => callback(songPath));
},
    stopGlobalSong:()=> ipcRenderer.send('stop-song-global'),

});


