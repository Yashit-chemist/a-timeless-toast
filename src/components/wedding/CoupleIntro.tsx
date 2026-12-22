import { useState } from "react";
import { motion } from "framer-motion";
import brideAsset from "@/assets/bride-yashi.jpg";
import groomAsset from "@/assets/groom-yashit.jpg";
import { wedding } from "@/lib/wedding";
import FlowerShower from "./FlowerShower";
import { Flower, Mandala } from "./Ornaments";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";
import SparkleOverlay from "./SparkleOverlay";

const people = [
	{
		role: "The Bride",
		name: wedding.bride,
		text: wedding.brideDescription,
		img: brideAsset,
		alt: `${wedding.bride}, the bride`,
		from: -90,
	},
	{
		role: "The Groom",
		name: wedding.groom,
		text: wedding.groomDescription,
		img: groomAsset,
		alt: `${wedding.groom}, the groom`,
		from: 90,
	},
];

const blooms = [
	"-left-3 top-2 h-12 w-12 text-maroon",
	"-right-2 top-8 h-9 w-9 text-rosegold",
	"-bottom-1 left-6 h-9 w-9 text-marigold",
	"-right-3 bottom-4 h-12 w-12 text-maroon",
];

const CoupleIntro = () => {
	// The flower shower starts the first time the bride and groom come into view.
	const [seen, setSeen] = useState(false);

	return (
		<section
			id="couple"
			className="relative overflow-hidden bg-background py-20 md:py-28"
		>
			<FlowerShower active={seen} light />
			<div aria-hidden className="bg-jali absolute inset-0 opacity-60" />
			<div className="container relative">
				<SectionTitle
					eyebrow="The Couple"
					title="Two Hearts, One Beginning"
					subtitle="Two hearts. Two families. One beautiful beginning."
				/>

				<motion.div
					onViewportEnter={() => setSeen(true)}
					viewport={{ once: true, amount: 0.2 }}
					className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2 md:gap-10"
				>
					{people.map((p) => (
						<motion.article
							key={p.role}
							initial={{ opacity: 0, x: p.from }}
							whileInView={{ opacity: 1, x: 0 }}
							viewport={{ once: true, margin: "-80px" }}
							transition={{
								duration: 1,
								ease: [0.2, 0.7, 0.2, 1],
							}}
							className="royal-card group relative rounded-lg px-6 pb-10 pt-12 text-center transition-transform duration-500 hover:-translate-y-2"
						>
							<SparkleOverlay
								count={16}
								className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
							/>
							<div className="relative mx-auto h-52 w-52 md:h-60 md:w-60">
								<Mandala className="absolute -inset-7 animate-spin-slower text-gold-deep/40" />
								<div className="absolute -inset-2.5 animate-spin-slow rounded-full border border-dashed border-gold" />
								<div className="absolute inset-0 overflow-hidden rounded-full ring-4 ring-gold ring-offset-4 ring-offset-card">
									<img
										src={p.img}
										alt={p.alt}
										loading="lazy"
										className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
									/>
								</div>
								{blooms.map((cls, i) => (
									<motion.span
										key={i}
										className={`absolute ${cls}`}
										initial={{ scale: 0, rotate: -90 }}
										whileInView={{ scale: 1, rotate: 0 }}
										viewport={{ once: true }}
										transition={{
											type: "spring",
											stiffness: 120,
											damping: 12,
											delay: 0.5 + i * 0.15,
										}}
									>
										<Flower className="h-full w-full" />
									</motion.span>
								))}
							</div>
							<Reveal
								delay={0.4}
								className="mt-10 text-xs uppercase tracking-[0.35em] text-gold-deep"
							>
								{p.role}
							</Reveal>
							<Reveal
								as="h3"
								delay={0.6}
								className="mt-2 font-script text-6xl text-maroon"
							>
								{p.name}
							</Reveal>
							<Reveal
								delay={0.8}
								className="mx-auto mt-4 max-w-xs font-serif text-xl italic text-muted-foreground"
							>
								“{p.text}”
							</Reveal>
						</motion.article>
					))}
				</motion.div>
			</div>
		</section>
	);
};

export default CoupleIntro;
