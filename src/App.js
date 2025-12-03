import { useState } from "react";
import SchemaBuilder from "@xrenders/schema-builder";

function App() {
  const [count, setCount] = useState(0);
  const defaultValue = {
    type: "object",
    properties: {
      inputName: {
        title: "简单输入框",
        placeholder: "简单输入框",
        type: "string",
        required: true,
      },
      disabledDemo: {
        title: "不可用",
        type: "string",
        default: "我是一个被 disabled 的值",
        disabled: true,
      },
      "fr-gyrb": {
        title: "数字输入框",
        tooltip: "只能输入数字哦",
        type: "number",
        widget: "inputNumber",
        props: {
          addonAfter: "px",
        },
      },
      color: {
        title: "颜色选择",
        description: "color",
        type: "string",
        format: "color",
      },
      bgImg: {
        title: "图片",
        description: "bgImg",
        type: "string",
        widget: "imageInput",
        placeholder: "ImageInput",
      },
      date: {
        title: "日期选择",
        type: "string",
        format: "date",
      },
      objectList: {
        title: "数组对象",
        description: "arrayObjList",
        type: "array",
        items: {
          title: "item",
          description: "item",
          type: "object",
          properties: {
            protocolTitle: {
              title: "协议名称",
              description: "protocolTitle",
              type: "string",
              widget: "input",
            },
            url: {
              title: "跳转地址",
              description: "url",
              type: "string",
              widget: "input",
            },
            color: {
              title: "文本颜色",
              description: "color",
              type: "string",
              format: "color",
            },
          },
          keys: {
            protocolTitle: {
              type: "string",
              title: "协议名称",
              description: "protocolTitle",
              widget: "input",
            },
            url: {
              type: "string",
              title: "跳转地址",
              description: "url",
              widget: "input",
            },
            color: {
              type: "string",
              title: "文本颜色",
              description: "color",
              format: "color",
            },
          },
        },
        widget: "tableList",
        child: {
          type: "object",
          title: "item",
          description: "item",
          keys: {
            protocolTitle: {
              type: "string",
              title: "协议名称",
              description: "protocolTitle",
              widget: "input",
            },
            url: {
              type: "string",
              title: "跳转地址",
              description: "url",
              widget: "input",
            },
            color: {
              type: "string",
              title: "文本颜色",
              description: "color",
              format: "color",
            },
          },
        },
      },
    },
  };
  return (
    <div style={{ height: "80vh" }}>
      <SchemaBuilder
        defaultValue={defaultValue}
        importBtn={true}
        exportBtn={true}
        pubBtn={false}
      />
    </div>
  );
}

export default App;
