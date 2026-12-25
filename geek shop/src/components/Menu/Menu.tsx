import styles from './Menu.module.css'

function Menu() {
    return (<div className={styles.container}>
        <div className={styles.campoPesquisa}>
            <input type="search" placeholder="Type your search"></input><button></button>
        </div>
        <div className={styles.login}>

        </div>

    </div>)
}
export default Menu;