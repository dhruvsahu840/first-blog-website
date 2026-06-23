import Image from 'next/image';
import classes from './hero.module.css';
import Link from 'next/link';
import classess from '../layout/logo.module.css'

export default function Hero() {

    return (
        <section className={classes.hero}>
            <div className={classes.image}>
                <Image
                    src='/image/site/monkey.png'
                    alt='An image of me'
                    height={300}
                    width={300}
                />
            </div>
            <div className={classess.logo}>
                <h1>Mai hu deepesh paglu🥰🥰 </h1>
                <p>CHAL BE LIKE OR SUBSCRIBE KR JLDI SE YAA LAFDA KARU</p>
                <Link href={'https://www.youtube.com/@DIPESH_LIVE'}>My Youtube channel</Link>
            </div>
        </section>
    )
}