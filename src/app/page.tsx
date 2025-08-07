"use client";
import { useEffect, useState } from "react";
import CMSPCard from "@/components/CMSPCard";
import CMSPModal from "@/components/CMSPModal";
import FilterBar from "@/components/FilterBar";
import { CMSP } from "@/types/cmsp";



export default function Home() {
  const [cmsps, setCmsps] = useState<CMSP[]>([]);
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCMSP, setSelectedCMSP] = useState<CMSP|null>(null);

  useEffect(() => {
    fetch("/cmsps.json")
      .then(res => res.json())
      .then(data => setCmsps(data));
  }, []);

  const filteredCMSPs = selectedType === "All"
    ? cmsps
    : cmsps.filter((cmsp:CMSP) => cmsp.type === selectedType);

  return (
    <main className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-4 text-white">Ethiopia CMSP Directory</h1>
      <div className="flex items-center">
        <FilterBar selected={selectedType} setSelected={setSelectedType} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCMSPs.map(c => (
          <CMSPCard key={c.id} data={c} onClick={() => setSelectedCMSP(c)} />
        ))}
      </div>
      {selectedCMSP && (
        <CMSPModal data={selectedCMSP} onClose={() => setSelectedCMSP(null)} />
      )}
    </main>
  );
}