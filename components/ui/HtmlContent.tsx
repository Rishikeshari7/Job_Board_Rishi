"use client"
import "react-quill/dist/quill.snow.css"; // Quill styles


import React from "react"
import DOMPurify from 'dompurify';

interface HtmlContentProps {
  content: string
  className?: string
}

export function HtmlContent({ content, className = "" }: HtmlContentProps) {
    console.log("content--->",content, typeof content)
  return (
    <div
      className={`prose prose-sm max-w-none ${className}`}
    //   dangerouslySetInnerHTML={{ __html:  DOMPurify.sanitize(content) }}
        dangerouslySetInnerHTML={{ __html: content }}
      style={
        {
          "--tw-prose-body": "rgb(55 65 81)",         // text-gray-700
          "--tw-prose-headings": "rgb(17 24 39)",     // text-gray-900
          "--tw-prose-links": "rgb(37 99 235)",       // text-blue-600
          "--tw-prose-bold": "rgb(17 24 39)",         // text-gray-900
          "--tw-prose-bullets": "rgb(107 114 128)",   // text-gray-500
          "--tw-prose-quotes": "rgb(17 24 39)",       // text-gray-900
        } as React.CSSProperties
      }
    >
 
    </div>
  )
}
