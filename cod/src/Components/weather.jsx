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
