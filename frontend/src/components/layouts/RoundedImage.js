import styles from './RoundedImage.module.css'
import stylesHome from '../../components/pages/Home'

function RoundedImage({ src, alt, width, centralize }) {
    return (
        <img
            className={`${styles.rounded_image} ${styles[width]} ${centralize ? styles.centralize : ''}`}
            src={src}
            alt={alt}
        />
    )
}

export default RoundedImage