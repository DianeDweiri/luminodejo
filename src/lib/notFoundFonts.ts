import { Bangers, Poppins } from "next/font/google";

const bangers = Bangers({ weight: "400", subsets: ["latin"], display: "swap" });
const poppins = Poppins({ weight: ["500", "600", "700"], subsets: ["latin"], display: "swap" });

export const notFoundFonts = { title: bangers.className, body: poppins.className };
