import Image from 'next/image';
import classes from './post-content.module.css'
import PostHeader from "./post-header";
import ReactMarkdown from 'react-markdown';
// import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
// import { atomDark } from 'react-syntax-highlighter/dist/cjs/styles/prism';


export default function PostContent(props) {
      console.log(props);
    const { post } = props;

    const imagePath = `/image/posts/${post.image}`

    const cumstomRenderers = {
        image(image) {


        },
        paragraph(paragraph) {
            const { node } = paragraph;
            if (node.children[0].type === 'image') {
                const image = node.children[0];

                return (
                    <div className={classes.image}>
                        <Image
                            src={`/image/posts/${post.slug}/${image.src}`}
                            alt={image.alt}
                            width={600}
                            height={300}
                        />
                    </div>
                )
            }
            return <p>{paragraph.children}</p>
        },
        code({ children }) {
            return (
                <pre className={classes.code}>
                    <code>{children}</code>
                </pre>
            );
        }

    };

    return (
        <article className={classes.content}>
            <PostHeader title={post.title} image={imagePath} />
            <ReactMarkdown components={cumstomRenderers} >{post.content}</ReactMarkdown>
        </article>
    )

}