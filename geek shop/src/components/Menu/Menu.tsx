import styles from './Menu.module.css'

function Menu() {
    return (<div className={styles.container}>
        <div className={styles.campoPesquisa}>
            <input type="search"></input><button></button>
        </div>
    </div>)
}
export default Menu