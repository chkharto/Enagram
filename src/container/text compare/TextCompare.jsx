import React, { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { CiCirclePlus } from "react-icons/ci";
import { GoArrowBoth } from "react-icons/go";
import { diffWords } from "diff";
import "./textCompare.css";

const TextCompare = () => {
  const [text1, setText1] = useState("");
  const [text2, setText2] = useState("");
  const [result, setResult] = useState(null);

  const handleCompare = () => {
    const diff = diffWords(text1, text2);
    const highlighted = diff.map((part, index) => {
      let style = {};
      if (part.added) style = { backgroundColor: "green" };
      if (part.removed)
        style = { backgroundColor: "red" };
      console.log(part);
      return (
        <span key={index} style={style}>
          {part.value}
        </span>
      );
    });
    // setText1(highlighted);
    // setText2(highlighted);
    console.log(highlighted);
    setResult(highlighted);
  };

  return (
    <div className="text-compare">
      <div className="compare-head">
        <div className="compare-head-left">
          <div className="dropdown">
            <span>ქართული</span>
            <MdKeyboardArrowDown className="dropdown-icon" />
          </div>
          <label className="format-check">
            <input type="checkbox" />
            ფორმატის შენარჩუნება
          </label>
        </div>

        <div className="new">
          <CiCirclePlus className="add-icon" />
          ახლის გახსნა
        </div>
      </div>
      <div className="line" />
      <div className="compare-body">
        <div className="text-area">
          <textarea
            placeholder="დაიწყე წერა..."
            value={text1}
            onChange={(e) => setText1(e.target.value)}
          />
        </div>
        <GoArrowBoth className="middle-arrow" />
        <div className="text-area">
          <textarea
            placeholder="დაიწყე წერა..."
            value={text2}
            onChange={(e) => setText2(e.target.value)}
          />
        </div>
      </div>

      <div className="compare-footer">
        <button className="compare-btn" onClick={handleCompare}>
          შედარება
        </button>
      </div>
      {result && (
        <div className="compare-result">
          <h3>შედარების შედეგი:</h3>
          <div>{result}</div>
        </div>
      )}
    </div>
  );
};

export default TextCompare;
