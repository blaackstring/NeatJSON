type CodeEditorProps= {
    initialValue?: string;
    language?: string;
    theme?: "vs-dark" | "light";
    height?: string;
}
type DataProps = {
    input: string|undefined;
    actualInput: string;
    output: string|undefined;
    isValidData: boolean;
    theme: "vs-dark" | "light";
}