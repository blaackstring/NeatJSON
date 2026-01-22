import CodeEditor from "@/components/CodeEditor";

export default function Home() {
  return (
    <div className="flex w-full  flex-col items-center justify-center font-mono container mx-auto">
        <CodeEditor height="550px" language="json"theme="dark" />
      </div>

  );
}
