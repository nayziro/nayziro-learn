const {app,BrowserWindow}=require('electron');
function make(){const w=new BrowserWindow({width:1200,height:800,title:'Nayziro Learn',webPreferences:{webviewTag:true,contextIsolation:true,nodeIntegration:false}});w.setMenuBarVisibility(false);w.loadFile('shell.html');}
app.whenReady().then(make);
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)make()});
