import { MapPin } from "lucide-react";

export default function ProfileCard({ profile }) {
    const { name, age, photo, bio, city, interests } = profile;

    return (
        <article className="overflow-hidden rounded-3xl border-2 border-coy-ink bg-white shadow-[4px_4px_0_0_#111]">
            {/* Plain <img> is used for external placeholder photos; draggable={false}
          stops the browser's native image-drag from fighting our swipe gesture. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={photo}
                alt={`${name}'s photo`}
                draggable={false}
                className="aspect-[4/3] w-full select-none object-cover"
            />

            <div className="space-y-3 p-4">
                <div>
                    <h2 className="text-2xl font-extrabold">
                        {name}, {age}
                    </h2>
                    <p className="mt-1 flex items-center gap-1 text-sm font-semibold text-coy-ink/70">
                        <MapPin size={16} />
                        {city}
                    </p>
                </div>

                <p className="text-sm leading-snug">{bio}</p>

                <ul className="flex flex-wrap gap-2">
                    {interests.map((interest) => (
                        <li
                            key={interest}
                            className="rounded-full border-2 border-coy-ink bg-coy-yellow px-3 py-1 text-xs font-bold"
                        >
                            {interest}
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}