import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>Namaste NextJs</h1>
      <h2 className="text-2xl text-gray-500">Home page</h2>
    </div>
  );
}
