import Counter from "@/components/Counter";
import Message from "@/components/Message";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <h3>React Next.js Application</h3>
      <Message text="Hello Next.js" color="red" />
      <Counter initCount={10} />
    </div>
  );
}
