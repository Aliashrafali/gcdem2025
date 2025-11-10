import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
// import { createReactEditorJS } from "react-editor-js";
// import Header from "@editorjs/header";
// import Image from "@editorjs/image";
// import Paragraph from "@editorjs/paragraph";
// import Embed from "@editorjs/embed";
// import Table from "@editorjs/table";
// import List from "@editorjs/list";
// import Warning from "@editorjs/warning";
// import Code from "@editorjs/code";
// import LinkTool from "@editorjs/link";
// import Raw from "@editorjs/raw";
// import Quote from "@editorjs/quote";
// import Marker from "@editorjs/marker";
// import CheckList from "@editorjs/checklist";
// import Delimiter from "@editorjs/delimiter";
// import InlineCode from "@editorjs/inline-code";
// import SimpleImage from "@editorjs/simple-image";
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";

// const tools = {
//     paragraph: { class: Paragraph, inlineToolbar: true },
//     header: Header,
//     image: Image,
//     embed: Embed,
//     table: Table,
//     list: List,
//     warning: Warning,
//     code: Code,
//     linkTool: LinkTool,
//     raw: Raw,
//     quote: Quote,
//     marker: Marker,
//     checklist: CheckList,
//     delimiter: Delimiter,
//     inlineCode: InlineCode,
//     simpleImage: SimpleImage,
// };

// const ReactEditorJS = createReactEditorJS();


interface RichTextEditorProps {
    content: string;
}

const RichTextEditor = forwardRef(({ content }: RichTextEditorProps, ref) => {
    // const editorInstance = useRef(null);
    const [value, setValue] = useState('');

    useImperativeHandle(ref, () => ({
        // save: () => editorInstance.current?.save(),
        save: () => value,

    }));

    // useEffect(() => {
    //     if (editorInstance.current && content) {
    //         // Parse the content if it is a JSON string
    //         const parsedContent = typeof content === "string" ? JSON.parse(content) : content;
    //         editorInstance.current.render(parsedContent).catch((error) => {
    //             // console.error("Render error:", error);
    //         });
    //     }
    // }, [content]);
    useEffect(() => {
        setValue(content);
    }, [content]);

    return (
        // <ReactEditorJS
        //     onInitialize={(instance) => (editorInstance.current = instance)}
        //     defaultValue={typeof content === "string" ? JSON.parse(content) : content}
        //     tools={tools}
        // />
        <ReactQuill theme="snow" value={value} onChange={setValue} />
        // <textarea className="editor border rounded px-3 py-2 w-full" ref={editorInstance} defaultValue={content}></textarea>
    );
});

export default RichTextEditor;
