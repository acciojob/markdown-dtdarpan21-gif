import React, {useState, useEffect} from 'react';
import {marked} from "marked";

function Markdown () {
    const [markdown, setMarkdown] = useState("");
    const [preview, setPreview] = useState("");

    useEffect(() => {
        const html= marked.parse(markdown);
        setPreview(html);
    },[markdown]);

    const handleChange = (e)=>{
        setMarkdown(e.target.value);
    };
  return (
    <div className ="app">
        <div className= "editor-section">
            <h2>Markdown Input</h2>
            <textarea
            className= "textarea"
            value ={markdown}
            onChange ={handleChange}
            placeholder= "Enter markdown here..."
            />
        </div>
        <div className = "preview-section">
            <h2>Live Preview</h2>
        

        <div className="preview"
        dangerouslySetInnerHTML= {{__html: preview}}
        />
        </div>
      
    </div>
  );
}

export default Markdown;
