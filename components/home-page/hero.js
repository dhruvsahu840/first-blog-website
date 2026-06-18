import Image from 'next/image';
import classes from './hero.module.css';


export default function Hero() {

    return (
        <section className={classes.hero}>
            <div className={classes.image}>
                <Image
                    src='/image/site/dhruv.png'
                    alt='An image of me'
                    height={300}
                    width={300}
                />
            </div>
            <h1>hii im dhruv
                <p>I'm a full stack web developer</p>
            </h1>
        </section>
    )
}