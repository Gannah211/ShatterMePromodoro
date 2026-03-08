try {
  require('electron-reload')(__dirname, {
    electron: require(`${__dirname}/node_modules/electron`)
  });
} catch (_) {}


const { app, BrowserWindow , ipcMain, webContents,Menu} = require('electron');
const path = require('path');
const windowStateKeeper = require('electron-window-state')
const sound = require("sound-play");


let mainWindow;
let timerInterval;
let remainingTime = 30*60;

const imagePaths =[
  'assets/timer/ArronTimer0.png',
  'assets/timer/ArronTimer1_5_9.png',
  'assets/timer/ArronTimer2.png',
  'assets/timer/ArronTimer6 _10.png',
  'assets/timer/ArronTimer4_12.png',
  'assets/timer/ArronTimer1_5_9.png',
  'assets/timer/ArronTimer6 _10.png',
  'assets/timer/ArronTimer7.png',
  'assets/timer/ArronTimer8.png',
  'assets/timer/ArronTimer1_5_9.png',
  'assets/timer/ArronTimer6 _10.png',
  'assets/timer/ArronTimer11.png',
]
let currentImageIndex =0;

const EndingAaronPaths =[
  'assets/ending/lovingArron1.png',
  'assets/ending/lovingArron2.png'
]
let currentEndingAaron =0;

const EndingjuliettePaths =[
  "assets/ending/jullieteLoving1.png",
  "assets/ending/julitteLoving2.png",
  "assets/ending/julitteLoving3.png"
]
let currentEndingjuliette =0;

const EndingKinjiPaths =[
  'assets/ending/kinjiloving1.png',
  'assets/ending/kinjiloving2.png',
]
let currentEndingKinji =0;
const EndingnazeeraPaths =[
  'assets/ending/naziraloving1.png',
  'assets/ending/naziraLoving2.png',
  'assets/ending/naziraLoving3.png'
]
let currentEndingnazeera =0;


let imageInterval;
let julietteInterval;
let aaronInterval;
let kinjiInterval;
let nazeeraInterval

function createWindow() {
  let winState =windowStateKeeper({defaultWidth:500, defaultHeight:650})
   mainWindow = new BrowserWindow({
    minWidth: 490,
    minHeight:400,
    maxHeight:650,
    maxWidth:500,
    width: winState.width,
    height: winState.height,
    x: winState.x,
    y:  winState.y,
    icon:path.join(__dirname,'assets/icons/icon.ico'),
    frame:false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
    nodeIntegration: false
    },
    
  });

  mainWindow.loadFile('index.html');
  winState.manage(mainWindow)
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });

});

function startImageAnimation(){
  currentImageIndex =0;
  imageInterval = setInterval(()=>{
    mainWindow.webContents.send("image-update", imagePaths[currentImageIndex]);

    currentImageIndex =(currentImageIndex+1)% imagePaths.length;
  }, 2000)
}

function stopImageAnimation(){
  clearInterval(imageInterval);
  currentImageIndex =0;
}
function startEndingjulietteAnimation(){
  currentEndingjuliette =0;
  julietteInterval = setInterval(()=>{
    mainWindow.webContents.send("juliette-image-update",EndingjuliettePaths[currentEndingjuliette]);
    currentEndingjuliette =(currentEndingjuliette+1) % EndingjuliettePaths.length;
  },750)
}

function startEndingAaronAnimation(){
  currentEndingAaron =0;
  aaronInterval = setInterval(()=>{
    mainWindow.webContents.send("aaron-image-update",EndingAaronPaths[currentEndingAaron]);
    currentEndingAaron =(currentEndingAaron+1) % EndingAaronPaths.length;
  },750)
}
function stopEndingAnimations() {
  clearInterval(julietteInterval);
  clearInterval(aaronInterval);
  currentEndingjuliette = 0;
  currentEndingAaron = 0;
}

//nazeera animation 
function startEndingNazeeraAnimation(){
  currentEndingnazeera =0;
  nazeeraInterval = setInterval(()=>{
    mainWindow.webContents.send("Nazeera-image-update",EndingnazeeraPaths[currentEndingnazeera]);
    currentEndingnazeera =(currentEndingnazeera+1) % EndingnazeeraPaths.length;
  },750)
}


//kinji animation 
function startEndingkinjiAnimation(){
  currentEndingKinji =0;
  kinjiInterval = setInterval(()=>{
    mainWindow.webContents.send("Kinji-image-update",EndingKinjiPaths[currentEndingKinji]);
    currentEndingKinji =(currentEndingKinji+1) % EndingKinjiPaths.length;
  },750)
}

ipcMain.on("start-timer",()=>{
  clearInterval(timerInterval);
  remainingTime=30*60;

  startImageAnimation();

  timerInterval = setInterval(()=>{
    remainingTime--;
    let minutes = Math.floor(remainingTime /60);
    let seconds =remainingTime % 60;

    mainWindow.webContents.send("timer-update", {minutes,seconds});

    if(remainingTime <= 0){
      clearInterval(timerInterval);
      stopImageAnimation();
      mainWindow.webContents.send("timer-done");
    }
  },1000);
});

ipcMain.on("stop-timer",()=>{
  clearInterval(timerInterval);
  stopImageAnimation();
})

function resetTimer(){
  clearInterval(timerInterval);
  remainingTime = 30*60;
  currentImageIndex = 0;
  console.log("timer reset to 30 minutes.")
}
ipcMain.on('app:quit', () => {
   console.log("Quit button clicked");
    app.quit();
});
 ipcMain.on('app:minimize',()=>{
  if(mainWindow){
    console.log("Minimize button clicked");
    mainWindow.minimize();
  }
 })

 ipcMain.on('go-to-second',() =>{
  mainWindow.loadFile('charcter.html')
 })

 ipcMain.on('go-back',() =>{
  stopEndingAnimations();
  mainWindow.loadFile('index.html')
 })
 ipcMain.on('open-new-page',(event , page) =>{
 if(page === 'timer.html') {
    resetTimer();
    setTimeout(() => {
      mainWindow.webContents.send("image-update", imagePaths[0]);
    }, 100); 
  }
  if(page=== 'ending.html'){
    startEndingjulietteAnimation();

    startEndingAaronAnimation();
  }
  if(page ==='endingKN.html'){
    startEndingNazeeraAnimation();
    startEndingkinjiAnimation();
  }
  mainWindow.loadFile(page);
 })
  
 ipcMain.on('go-back-to-second',() =>{
  resetTimer()
  mainWindow.loadFile('charcter.html')
 })

ipcMain.on("show-song-menu", (event) => {
  const template = [
    {
      label: 'Everyone Wants to Rule the World',
      click: () => {
        event.sender.send('play-song', path.join(__dirname, 'assets/songs/Everybody Wants To Rule The World.mp3'));
      }
    },
    {
      label: 'Skyfall',
      click: () => {
        event.sender.send('play-song', path.join(__dirname, 'assets/songs/Skyfall .mp3'));
      }
    }
  ];
  
  const menu = Menu.buildFromTemplate(template);
  
  // Get the main window instead of using fromWebContents
  menu.popup({
    window: mainWindow,
    callback: () => {
      // Ensure focus returns to the main window after menu closes
      if (mainWindow && !mainWindow.isDestroyed()) {
        mainWindow.focus();
      }
    }
  });
});

let currentSong = null;
let loopSong = false;

// function playGlobalAudio(songPath) {
//   if (!songPath) return;
//   currentSong = songPath;
//   loopSong = true;

//   const playLoop = async () => {
//     while (loopSong) {
//       await sound.play(currentSong);
//     }
//   };
//   playLoop();
// }

// ipcMain.on("play-song-global", (event, songPath) => {
//   loopSong = false; 
//   playGlobalAudio(songPath);
// });

// ipcMain.on("stop-song-global", () => {
//   loopSong = false;
// });




