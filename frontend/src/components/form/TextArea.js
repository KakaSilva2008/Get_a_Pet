import styles from './Input.module.css'

function TextArea({ type, text, name, placeholder, handleOnChange, value, multiple }) {
    return (
        <div className={styles.form_control}>
            <label htmlFor={name}>{text}</label>
            <textarea name={name} id={name} placeholder={placeholder} onChange={handleOnChange} value={value} {...(multiple ? { multiple } : '')} />
        </div>
    )
}

export default TextArea