"use client";

import React, { useEffect, useState } from "react";
import Editor, { OnMount } from "@monaco-editor/react";
import UploadWithButton from "./UploadWithButton";



const CodeEditor = ({ initialValue = undefined, language = "json", theme = "vs-dark", height = "400px", }: CodeEditorProps) => {


    const handleEditorDidMount: OnMount = (editor, monaco) => {
        editor.focus();
    };
    const [Data, setData] = useState<DataProps>({
        input: undefined,
        actualInput: '',
        output: undefined,
        isValidData: false,
        theme: "vs-dark",
    });


    const handleFormat = () => {
        try {
            const compactvalue = JSON.stringify(JSON.parse(Data.input as string), null, 2);
            if (JSON.parse(Data.input as string)) {
                setData((prev) => ({ ...prev, output: compactvalue, isValidData: true }));
            } else throw new Error("Invalid data");
        } catch (error) {
            setData((prev) => ({ ...prev, output: String(error), isValidData: false }));
        }
    };

    const handleCompact = () => {
        try {
            const compactvalue = JSON.stringify(JSON.parse(Data.input as string), null, 0);
            if (JSON.parse(Data.input as string)) {
                setData((prev) => ({ ...prev, output: compactvalue, isValidData: true }));
            } else throw new Error("Invalid data");
        } catch (error) {
            setData((prev) => ({ ...prev, output: String(error as string), isValidData: false }));
        }
    };

    const handleOutputChange = (value: string) => {
        try {
            setData((prev) => ({ ...prev, output: value, isValidData: true }));
        } catch (error) {
            setData((prev) => ({ ...prev, output: String(error), isValidData: false }));
        }
    };



    const handleInputChange = (value: string) => {
        try {
            setData((prev) => ({ ...prev, input: value, isValidData: true }));
        } catch (error) {
            setData((prev) => ({ ...prev, isValidData: false }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const content = e.target?.result as string;
                setData((prev) => ({ ...prev, input: content, isValidData: true, actualInput: content, output: content }));
            }
            reader.readAsText(file);
        }
    }

    const downloadfile = () => {
        const blob = new Blob([Data.output as string], { type: "application/json" });
        if (!Data.isValidData) {
            handleFormat();
        }
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "NeatJSON.json";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    return (
        <div className="w-full  rounded-md overflow-hidden">
            <UploadWithButton theme={Data.theme} setData={setData} handleFileChange={handleFileChange} handleFormat={handleFormat} handleCompact={handleCompact} isValidData={Data.isValidData} downloadfile={downloadfile} />
            <div className="flex w-full p-2  flex-col lg:flex-row gap-3 ">
                <div className="lg:w-1/2">
                    <Editor
                        height={height}
                        defaultLanguage={language}
                        onChange={(value) => handleInputChange(value!)}
                        value={Data.input}
                        defaultValue={initialValue}
                        theme='light'
                        onMount={handleEditorDidMount}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            wordWrap: "on",

                        }}
                    />
                </div>


                <div className="lg:w-1/2">
                    <Editor
                        height={height}
                        defaultLanguage={language}
                        onChange={(value) => handleOutputChange(value!)}
                        value={Data.output}
                        defaultValue={initialValue}
                        theme={Data.theme}
                        onMount={handleEditorDidMount}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            wordWrap: "on",

                        }}
                    />
                </div>
            </div>

        </div>
    );
};

export default CodeEditor;
