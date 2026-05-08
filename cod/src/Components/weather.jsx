// import { useRef, useState } from "react";
// export default function Weather() {
//   const cityNameRef = useRef(null); 
//   const [info, setInfo] = useState("");

//   async function showInfo() {
//     const city = cityNameRef.current.value;
//     if (!city) {
//       alert("Shahar nomini kiriting!");
//       return;
//     }
//     const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=81a5d39de1b847d6a3b7fbc04912b1f4&units=metric`;
//     try {
//       let response = await fetch(url);
//       let weather = await response.json();

//       if (weather.cod === "404") {
//         setInfo("Shahar topilmadi!");
//       } else {
//         setInfo(JSON.stringify(weather, null, 4));
//       }
//     } catch (error) {
//       setInfo("Xatolik yuz berdi!");
//     }
//   }   

//   return (
//     <div style={{ padding: "20px" }}>
//       <input 
//         ref={cityNameRef} 
//         type="text" 
//         placeholder="Shahar nomini yozing..." 
//       />
//       <button onClick={showInfo}>Ma'lumot olish</button>
//       <hr />
//         <pre style={{ background: "#f4f4f4", padding: "10px" }}>
//         {info || "Hozircha ma'lumot yo'q"}
//       </pre>
//     </div>
//   );
// }
//////////////////////////////////////////////////////////////////////////////////////////////////////
// import {useState ,useRef } from "react"
// export default function Weather () {
//     const cityNameRef = useRef(null)
//     const [info, setInfo] = useState("")

//     async function  showInfo() {
//         const city = cityNameRef.current.value;
//         if (!city) {
//             alert("shaxar nomini kiriting!");
//             return
//         }

//       const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=81a5d39de1b847d6a3b7fbc04912b1f4&units=metric`;
//             try {
//                 let response = await fetch(url);
//                 let weather = await response.json();

//                 if (weather.cod === "404") {
//                     setInfo("shaxar topilmadi ");
//                 }else{
//                     setInfo(`harorat ${weather.main.temp} C,  namlik: ${weather.main.humidity} %, shamol tezligi: ${weather.wind.speed} m/s, Holat:  ${weather.weather[0].description}`);
//                     // setInfo(JSON.stringify(weather, null, 4))
//                 }
//             } catch (error) {
//                 setInfo("xatolik yuz berdi!")
//             }
//     }
//     return(
//         <div style={{padding: "20px"}}>
//         <input type="text" 
//         ref={cityNameRef}
//         placeholder="shaxar nomini kiriting..."
//         />
//         <button onClick={showInfo}>Ma'lumotlarni olish</button>
//         <hr />
//         <pre style={{background: "#0000", padding: "10px"}}>
//             {info || "xozircha malumot yoq"}
//         </pre>
//         </div>
//     )
// }






import React, { useState, useRef, useEffect } from "react";
import "./weather.css";

const MalumotQatori = ({ label, qiymat, oxirgi, klass }) => (
    <div className={`malumot-qatori ${oxirgi ? 'oxirgi' : ''}`}>
        <span className="label">{label}</span>
        <span className={`qiymat ${klass || ''}`}>{qiymat}</span>
    </div>
);   

export default function ObHavo() {
    const shaharRef = useRef(null);
    const [havo, setHavo] = useState(null);
    const [xato, setXato] = useState("");
    const [vaqt, setVaqt] = useState("");

    useEffect(() => {
        const yangila = () => {
            setVaqt(new Date().toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' }));
        };
        yangila();
        const timer = setInterval(yangila, 60000);
        return () => clearInterval(timer);     
    }, []);

    const izlash = async () => {
        const shahar = shaharRef.current.value;
        if (!shahar) return alert("Shahar nomini kiriting!");

        try {
            setXato("");
            const api_key = "81a5d39de1b847d6a3b7fbc04912b1f4";
            const response = await fetch(
                `https://api.openweathermap.org/data/2.5/weather?q=${shahar}&appid=${api_key}&units=metric&lang=uz`
            );
            const data = await response.json();

            if (data.cod !== 200) throw new Error("Shahar topilmadi!");
            setHavo(data);
        } catch (err) {
            setXato(err.message);
            setHavo(null);
        }
    };

    return (
        <div className="konteyner">
            <div className="qidiruv-paneli">
                <input ref={shaharRef} className="kirish-maydoni" placeholder="Shaharni kiriting..." />
                <button onClick={izlash} className="tugma">Izlash</button>
            </div>

            {xato && <p style={{ color: 'red', fontWeight: 'bold' }}>{xato}</p>}

            {havo && (
                <div className="vidjet">
                    <div className="vidjet-tepasi">
                        <span className="sarlavha">HOZIRGI OB-HAVO</span>
                        <span className="vaqt">{vaqt}</span>
                    </div>

                    <div className="vidjet-ichki">
                        <div className="chap-taraf">
                            <div className="harorat-qatori">
                                <img 
                                    className="havo-ikonka"
                                    src={`https://openweathermap.org/img/wn/${havo.weather[0].icon}@4x.png`} 
                                    alt="icon" 
                                />
                                <div className="daraja-konteyner">
                                    <span className="gradus">{Math.round(havo.main.temp)}</span>
                                    <div className="birliklar">
                                        <span className="belgi">°</span>
                                        <span className="selziy">C</span>
                                    </div>
                                </div>
                            </div>
                            <div className="holat-matni">
                                {havo.weather[0].description.charAt(0).toUpperCase() + havo.weather[0].description.slice(1)}
                            </div>
                        </div>

                        <div className="ong-taraf">
                            <MalumotQatori 
                                label="Sezilarli harorat" 
                                qiymat={`${Math.round(havo.main.feels_like)}°`} 
                            />
                            <MalumotQatori 
                                label="Shamol" 
                                qiymat={`${Math.round(havo.wind.speed * 3.6)} km/soat`} 
                            />
                            <MalumotQatori 
                                label="Kuchli shamol" 
                                qiymat={`${Math.round((havo.wind.speed * 3.6) + 12)} km/soat`} 
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}