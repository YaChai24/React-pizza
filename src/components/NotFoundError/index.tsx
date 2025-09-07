import React from 'react'

import styles from './NotFoundError.module.scss'

export const NotFoundError: React.FC = () => {
  return (
    <div className={styles.root}>
        <h1>
         <span>😕</span>
          <br />
         Ничего не найдено
        </h1>
        <p className={styles.description}>Вероятней всего, вы не заказывали ещё пиццу. <br />  Для того, чтобы заказать пиццу, перейди на главную страницу.</p>
    </div>
  )
}
