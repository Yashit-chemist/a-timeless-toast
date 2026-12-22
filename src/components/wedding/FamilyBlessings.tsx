import { motion } from "framer-motion";
import brideParents from "@/assets/parents-bride.jpg";
import groomParents from "@/assets/parents-groom.jpg";
import { wedding } from "@/lib/wedding";
import { Diya, DrawnBorder, Flower, Mandala } from "./Ornaments";
import Reveal from "./Reveal";
import SectionTitle from "./SectionTitle";

const families = [
	{ title: "Groom's Family", parents: wedding.groomParents, photo: groomParents },
	{ title: "Bride's Family", parents: wedding.brideParents, photo: brideParents },
];

const corners = ["-left-4 -top-4", "-right-4 -top-4", "-bottom-4 -left-4", "-bottom-4 -right-4"];

const FamilyBlessings = () => (
	<section id="blessings" className="relative overflow-hidden bg-emerald py-20 md:py-28">
		<div aria-hidden className="bg-jali absolute inset-0" />
		<Mandala className="absolute -right-52 top-1/2 h-[40rem] w-[40rem] -translate-y-1/2 animate-spin-slower text-gold/25" />
		<div className="container relative">
			<SectionTitle tone="dark" eyebrow="With Love" title="Family Blessings" />

			<motion.div
				initial={{ opacity: 0, y: 50, scale: 0.96 }}
				whileInView={{ opacity: 1, y: 0, scale: 1 }}
				viewport={{ once: true, margin: "-80px" }}
				transition={{ duration: 1 }}
				className="relative mx-auto max-w-3xl rounded-sm bg-card px-6 py-12 text-center shadow-elegant md:px-14 md:py-16"
			>
				<DrawnBorder className="text-gold" />
				<div className="pointer-events-none absolute inset-3 border border-gold/40" />
				{corners.map((pos) => (
					<Flower key={pos} className={`absolute h-10 w-10 text-maroon ${pos}`} />
				))}

				<Reveal className="font-display text-sm tracking-[0.25em] text-gold-deep">॥ Shubh Vivah ॥</Reveal>
				<Reveal
					delay={0.2}
					className="mx-auto mt-6 max-w-xl font-serif text-2xl italic leading-relaxed text-maroon md:text-3xl"
				>
					“With the blessings of our beloved families, we invite you to celebrate the beginning of our forever.”
				</Reveal>

				<div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6">
					{families.map((f, i) => (
						<motion.div
							key={f.title}
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.3 + i * 0.2 }}
						>
							<h3 className="font-display text-lg text-gold-deep">{f.title}</h3>
							<span aria-hidden className="mx-auto mt-3 block h-px w-16 bg-gold" />
							<div className="mx-auto mt-6 w-48 rounded-b-md rounded-t-[5rem] bg-gold-gradient p-1 shadow-gold md:w-52">
								<img
									src={f.photo}
									alt={f.parents}
									loading="lazy"
									className="block aspect-[4/5] w-full rounded-b-sm rounded-t-[4.75rem] object-cover"
								/>
							</div>
							<Reveal delay={0.3} className="mt-5 font-serif text-2xl text-foreground">
								{f.parents}
							</Reveal>
						</motion.div>
					))}
				</div>

				<div className="mt-12 flex items-end justify-center gap-6">
					<Diya />
					<Diya className="translate-y-1" />
					<Diya />
				</div>
				<Reveal className="mt-6 font-serif text-xl italic text-muted-foreground">
					With blessings, joy, and endless love, we begin our forever.
				</Reveal>
			</motion.div>
		</div>
	</section>
);

export default FamilyBlessings;
