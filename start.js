        const display=document.querySelector(".timer p");
        const startBtn=document.querySelector(".start-btn");
        const stopBtn=document.querySelector(".stop-btn");
        const resetBtn=document.querySelector(".reset-btn");
        const lapBtn=document.querySelector(".laps-btn");
        const lapList=document.querySelector(".laps ul");

        let hours=0;
        let minutes=0;
        let seconds=0;
        let milliseconds=0;

        let interval;
        let running=false;
        startBtn.addEventListener("click",function(){
            if(!running){
                interval=setInterval(startStopwatch,10);
                running=true;
            }
        });

        function startStopwatch(){
            milliseconds++;
            if(milliseconds==100){
                milliseconds=0;
                seconds++;
            }
            if(seconds==60){
                seconds=0;
                minutes++;
            }
            if(minutes==60){
                minutes=0;
                hours++;
            }
            updateDisplay();
        }

        stopBtn.addEventListener("click",function(){
            clearInterval(interval);
            running=false;
        });

        resetBtn.addEventListener("click",function(){
            clearInterval(interval);
            running=false;
            hours=0;
            minutes=0;
            seconds=0;
            milliseconds=0;

            updateDisplay();
        })

        function updateDisplay(){
            let h=hours;
            let m=minutes;
            let s=seconds;
            let ms=milliseconds;
            if(h<10)h="0"+h;
            if(m<10)m="0"+m;
            if(s<10)s="0"+s;
            if(ms<10)ms="0"+ms;
            display.innerText=h+":"+m+":"+s+":"+ms;
        }

        let lapNumber=1;
        lapBtn.addEventListener("click",function(){
            if(!running){
                return;
            }
            let li=document.createElement("li");
            li.innerText="Lap"+lapNumber+":"+display.innerText;
            lapList.appendChild(li);
            lapNumber++;
        })