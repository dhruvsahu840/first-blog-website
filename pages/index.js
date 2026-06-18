import { Fragment } from "react";
import Hero from "../components/home-page/hero";
import FeaturedPostPage from "../components/home-page/featured-post";
import { getFeaturedPost } from "../lib/posts-util";
import Head from "next/head";

export default function HomePage(props) {

    return (
        <Fragment>
            <Head>
                <title>Dhruv's blog</title>
                <meta name="description" content='I post about programming and web development.' />
            </Head>
            <Hero />
            <FeaturedPostPage posts={props.posts} />
        </Fragment>
    )
}

export function getStaticProps(){
const featuredPosts = getFeaturedPost();
    return{
        props:{
            posts: featuredPosts
        },
    }

}

