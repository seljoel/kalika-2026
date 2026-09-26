import Markdown from "react-markdown";

export default function Markd({ content }: { content: string }) {
    return <Markdown components={{
        p: ({ children }) => <p className="mb-2">{children}</p>,
        ul: ({ children }) => <ul className='list-disc ml-4'>{children}</ul>,
        ol: ({ children }) => <ul className='list-decimal ml-4'>{children}</ul>,
        li: ({ children }) => <li className='list-item'>{children}</li>,
        a: ({ children, ...props }) => <a className="cursor-pointer text-kalika-cream underline underline-offset-2 hover:text-kalika-cream/80 transition-all"  {...props}>{children}</a>
    }}>
        {content}
    </Markdown >
}