import cpuBenchmarks from "../services/cpuBenchmarks";
import gpuBenchmarks from "../services/gpuBenchmarks";

export default function checkCompatibility(pc, reqs) {

    if (!pc || !reqs) return null;

    const cpuPass =
        cpuBenchmarks[pc.cpu] >= cpuBenchmarks[reqs.cpu];

    const gpuPass =
        gpuBenchmarks[pc.gpu] >= gpuBenchmarks[reqs.gpu];

    const ramPass =
        Number(pc.ram) >= reqs.ram;

    return {

        cpuPass,
        gpuPass,
        ramPass,

        overall:
            cpuPass &&
            gpuPass &&
            ramPass

    };

}