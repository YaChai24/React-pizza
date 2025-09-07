import React from 'react'
// import qs from 'qs';
// import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';


import { Loader, PizzaBlock, Categories, Pagination, Sort } from '../components'

// import { lists } from '../components/Sort';

import { useAppDispatch } from '../redux/store';
import { filterSelector } from '../redux/filter/selectors';
import { pizzaSelectorData } from '../redux/pizzas/selectors';
import { setCategoriesId, setCurrentPage } from '../redux/filter/slice';
import { fetchPizzas } from '../redux/pizzas/asyncAction';


const Home: React.FC = () => {
  // const navigate = useNavigate();
  // const isMounted = React.useRef(false);
  // const isSearch = React.useRef(false);


  const {items, status } = useSelector(pizzaSelectorData);
  const { categoriesId, sortType, currentPage, searchInput } = useSelector(filterSelector);
  // const sortType = useSelector((state) => state.filter.sortType.sort)
  const dispatch = useAppDispatch();

  

  const onChangeCategories = React.useCallback ((index: number) => {
    dispatch(setCategoriesId(index));
}, []);
 
  const onChangePage = (page: number) => {
    dispatch(setCurrentPage(page))
  }

  import('../utils/math').then((math => {
    console.log(math.add(777, 888))
  })) // динамический импорт

  const getPizzas = async () => {
    const sortBy = sortType.sort.replace('-', '');
    const order = sortType.sort.includes('-') ? "desc" : "asc";
    const category = categoriesId > 0 ? `category=${categoriesId}` : '';
    const search = searchInput.trim().toLowerCase() ? `&search=${searchInput.toLowerCase()}` : '';


      dispatch(
        fetchPizzas({
        currentPage: String(currentPage),
        category,
        sortBy,
        order,
        search
      }))

    window.scrollTo(0, 0);
  }


  // Если изменили параметры и был первый рендер 
  //  React.useEffect(() => {
  //     if(isMounted.current) {
  //       const params = ({
  //       categoriesId: categoriesId > 0 ? categoriesId : null,
  //       sortType: sortType.sort,
  //       currentPage,
  //     });

  //     const queryString = qs.stringify(params, {skipNulls: true} )

  //       navigate(`/?${queryString}`);
       
  //     }

  //     if (window.location.search) {
  //       dispatch(fetchPizzas({} as SearchPizzaParams));
  //     }

  //     isMounted.current = true;
  //   }, [categoriesId, sortType.sort, currentPage]);

React.useEffect (() => {
  getPizzas()
}, [categoriesId, sortType.sort, searchInput, currentPage])

// Если был первый рендер то проверяем URL-параметры и сохраняем  в редуксе 
//   React.useEffect(() => { 
//     if (window.location.search) {
//       const params = (qs.parse(window.location.search.substring(1))) as unknown as SearchPizzaParams;     
//       const sortType = lists.find(obj => obj.sort === params.sortBy)
  
//       dispatch(
//         setFilters({
//             searchInput: params.search,
//             categoriesId: Number(params.category),
//             currentPage: Number(params.currentPage),
//             sortType: sortType || lists[0],
//       })
//       )

//       isSearch.current = true;
//     }
// }, [])

// //Если был первый рендер то запрашиваем пиццы 
//   React.useEffect(() => {
//     window.scroll(0, 0);

//     if(!isSearch.current) {
//       getPizzas();
//     }

//     isSearch.current = false;

//   }, [categoriesId, sortType.sort, searchInput, currentPage]);  // [] - didMount, useEffect will run only once when the component mounts


  return (
   <div className="container">
      <div className="content__top">
         <Categories value={categoriesId} onChangeCategories={onChangeCategories} />
         <Sort value={sortType} />
      </div>
      
       <h2 className="content__title">Все пиццы</h2>
       {
        status === 'error' ? 
        <div className="content__error-info">
          <h2>Произошла ошибка 😕</h2>
          <p>К сожалению, не удалось получить пиццы. Попробуйте повторить попытку позже.</p>
        </div>
        : (
          <div className="content__items">     
        {
         status === 'loading' ? ([...new Array(10)].map((_, index) => <Loader key={index} />)) : (items.map((obj: any) => <PizzaBlock key={obj.id} {...obj} />))
        }
        </div> 
       )
      }

        <Pagination currentPage={currentPage} onChangePage={onChangePage} />
    </div>
  )
}

export default Home;
