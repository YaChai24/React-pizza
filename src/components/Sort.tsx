import React from 'react';

import {  useDispatch } from 'react-redux';
import { Sort as SortType, SortPopup } from '../redux/filter/types';
import { setSortType } from '../redux/filter/slice';


type SortLists = {
  name: string;
  sort: SortPopup;
  order: string;
}

type SortPropsType = {
  value: SortType;
}

export const lists: SortLists[] = [{ name: 'популярности (ASC)', sort: SortPopup.RATING_DESC, order: 'desc' },
               { name: 'популярности (DESC)',  sort: SortPopup.RATING_ASC, order: 'asc' },
               { name: 'цене (ASC)',         sort: SortPopup.PRICE_DESC,  order: 'desc' },
               { name: 'цене (DESC)',          sort: SortPopup.PRICE_ASC,  order: 'asc' },
               { name: 'алфавиту (ASC)',     sort: SortPopup.TITLE_DESC,  order: 'desc' },
               { name: 'алфавиту (DESC)',      sort: SortPopup.TITLE_ASC,  order: 'asc' },];
// [] - массивы
// {} - обьекты 


export const Sort: React.FC<SortPropsType> = React.memo(({ value }) => {
  const dispatch = useDispatch(); 
  const sortRef = React.useRef<HTMLDivElement>(null);
  const [isVisiblePop, setIsVisiblePop] = React.useState(false);
  

  const onClickSort = (obj: SortLists) => {
    dispatch(setSortType(obj))
    setIsVisiblePop(false)
  }
 

  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if ( sortRef.current && !event.composedPath().includes(sortRef.current)) {
        setIsVisiblePop(false)
      }
    }

    document.body.addEventListener('click', handleClickOutside)

    return () => {
      document.body.removeEventListener('click', handleClickOutside)
    }
  }, [])
  
  return (
    <div ref={sortRef} className="sort">
      <div className="sort__label">
        <svg
          width="10"
          height="6"
          viewBox="0 0 10 6"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M10 5C10 5.16927 9.93815 5.31576 9.81445 5.43945C9.69075 5.56315 9.54427 5.625 9.375 5.625H0.625C0.455729 5.625 0.309245 5.56315 0.185547 5.43945C0.061849 5.31576 0 5.16927 0 5C0 4.83073 0.061849 4.68424 0.185547 4.56055L4.56055 0.185547C4.68424 0.061849 4.83073 0 5 0C5.16927 0 5.31576 0.061849 5.43945 0.185547L9.81445 4.56055C9.93815 4.68424 10 4.83073 10 5Z"
            fill="#2C2C2C"
          />
        </svg>
        <b>Сортировка по:</b>
        <span onClick={() => setIsVisiblePop(!isVisiblePop)}>{value.name}</span>
      </div> 

      {
        isVisiblePop && <div className="sort__popup">
          <ul>
          {
            lists.map((obj, i) => <li key={i} onClick={() => onClickSort(obj)} className={value.sort === obj.sort ? 'active' : ''}>{obj.name}</li>)
          }
          </ul>
      </div>
      }
      
      
    </div>
  );
})


