import type { Metadata } from "next";
import Portfolio from "./Portfolio";

export const metadata: Metadata = {
  title: "Dev Kumar — Machine Learning Engineer",
  description: "Production ML systems spanning data, models, evaluation, inference, and continuous learning.",
};

export default function Home() { return <Portfolio />; }
