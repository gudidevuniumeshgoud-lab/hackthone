import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { MdLocationOn, MdSmartToy } from "react-icons/md";

const LiveLocation = () => {
  const [coords, setCoords] = useState({ lat: 51.505, lng: -0.09 });
  const [address, setAddress] = useState("Detecting location...");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = () => {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          setCoords({ lat: latitude, lng: longitude });
          
          try {
            const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
            const data = await res.json();
            setAddress(data.display_name || "Address found");
          } catch (e) {
            setAddress("Address unavailable");
          }
          setLoading(false);
        },
        () => {
          setAddress("Location access denied");
          setLoading(false);
        }
      );
    };

    fetchLocation();
    const interval = setInterval(fetchLocation, 30000);
    return () => clearInterval(interval);
  }, []);

  const mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${coords.lng - 0.005}%2C${coords.lat - 0.005}%2C${coords.lng + 0.005}%2C${coords.lat + 0.005}&layer=mapnik&marker=${coords.lat}%2C${coords.lng}`;

  return (
    <div className="glass-card p-6 h-full border-cyan-500/20 flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-lg font-bold text-white tracking-wider uppercase">Live Tracking</h2>
          <p className="text-gray-500 text-[10px] font-display font-bold tracking-[0.2em] mt-0.5">SATELLITE POSITIONING ACTIVE</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
          <motion.div 
            className="w-2 h-2 rounded-full bg-cyan-400"
            animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          />
          <span className="text-[10px] font-display font-black text-cyan-400 tracking-widest">ENCRYPTED</span>
        </div>
      </div>

      <div className="relative flex-1 min-h-[300px] rounded-2xl overflow-hidden border border-white/10 group bg-gray-900">
        {/* Futuristic Scan Overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
          <motion.div 
            className="w-full h-1 bg-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            animate={{ top: ["0%", "100%", "0%"] }}
            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
            style={{ position: "absolute" }}
          />
          <div className="absolute top-4 left-4 p-2 bg-black/60 backdrop-blur-md rounded-lg border border-cyan-500/30 text-[9px] font-mono text-cyan-400">
            LAT: {coords.lat.toFixed(6)}<br/>
            LNG: {coords.lng.toFixed(6)}
          </div>
        </div>

        <iframe
          title="Live Map"
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          marginHeight="0"
          marginWidth="0"
          src={mapUrl}
          className="grayscale invert brightness-[0.7] contrast-[1.2]"
        />
      </div>

      <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10">
        <div className="flex items-center gap-3 mb-2">
          <MdLocationOn className="text-cyan-400" />
          <span className="text-gray-500 text-[10px] font-display font-bold tracking-widest uppercase">Current Address</span>
        </div>
        <p className="text-white text-sm font-body leading-relaxed">
          {loading ? "Calculating..." : address}
        </p>
      </div>
    </div>
  );
};

export default LiveLocation;
