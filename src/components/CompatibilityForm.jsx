import { useState, useEffect } from "react";
import cpuBenchmarks from "../services/cpuBenchmarks";
import gpuBenchmarks from "../services/gpuBenchmarks";
import Select from "react-select";
export default function CompatibilityForm() {

    const [cpu, setCpu] = useState("");
    const [gpu, setGpu] = useState("");
    const [ram, setRam] = useState("");
    function savePC() {

        const myPC = {

            cpu,
            gpu,
            ram

        };

        localStorage.setItem("myPC", JSON.stringify(myPC));

        alert("PC Saved!");

    }

    useEffect(() => {

        const savedPC = JSON.parse(localStorage.getItem("myPC"));

        if (savedPC) {

            setCpu(savedPC.cpu);
            setGpu(savedPC.gpu);
            setRam(savedPC.ram);

        }

    }, []);

    const cpuOptions = Object.keys(cpuBenchmarks).map(cpu => ({
        value: cpu,
        label: cpu
    }));

    const gpuOptions = Object.keys(gpuBenchmarks).map(gpu => ({
        value: gpu,
        label: gpu
    }));

    return (

        <div className="compatibility-form">

            <Select
                options={cpuOptions}
                placeholder="Search CPU..."
                value={cpuOptions.find(option => option.value === cpu)}
                onChange={(selected) => setCpu(selected.value)}
                styles={{
                    control: (base) => ({
                        ...base,
                        background: "#242424",
                        border: "none",
                        color: "white"
                    }),
                    menu: (base) => ({
                        ...base,
                        background: "#242424"
                    }),
                    option: (base, state) => ({
                        ...base,
                        background: state.isFocused ? "#72db10" : "#242424",
                        color: state.isFocused ? "black" : "white"
                    }),
                    singleValue: (base) => ({
                        ...base,
                        color: "white"
                    }),
                    input: (base) => ({
                        ...base,
                        color: "white"
                    })
                }}
            />

            <Select
                options={gpuOptions}
                placeholder="Search GPU..."
                value={gpuOptions.find(option => option.value === gpu)}
                onChange={(selected) => setGpu(selected.value)}
                styles={{
                    control: (base) => ({
                        ...base,
                        background: "#242424",
                        border: "none",
                        color: "white"
                    }),
                    menu: (base) => ({
                        ...base,
                        background: "#242424"
                    }),
                    option: (base, state) => ({
                        ...base,
                        background: state.isFocused ? "#72db10" : "#242424",
                        color: state.isFocused ? "black" : "white"
                    }),
                    singleValue: (base) => ({
                        ...base,
                        color: "white"
                    }),
                    input: (base) => ({
                        ...base,
                        color: "white"
                    })
                }}
            />


            <select
                value={ram}
                onChange={(e) => setRam(e.target.value)}
            >

                <option value="">Select RAM</option>
                <option>6</option>
                <option>8</option>
                <option>16</option>
                <option>32</option>
                <option>64</option>

            </select>

            <button onClick={savePC}>Save my PC</button>
        </div>

    );
}