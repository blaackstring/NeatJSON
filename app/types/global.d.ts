type TCodeEditorProps= {
    initialValue?: string;
    language?: string;
    theme: "dark" | "light";
    height?: string;
}
type TDataProps = {
    input?: string;
    actualInput: string;
    output: string|undefined;
    isValidData: boolean;
    theme: "dark" | "light";
}

