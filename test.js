// 获取当前时间展示
function showTime(){
    const date=new Date();
    document.getElementById("nowTime").innerText=date.toLocaleString()
}
showTime();

//测试交互函数
function runTest(){
    const box=document.getElementById("result");
    box.innerHTML=`
    JS脚本加载正常<br>
    前端交互运行成功<br>
    仓库网页资源读取正常
    `
    console.log("前端脚本执行完毕");
}
