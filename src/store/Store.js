import { createStore, applyMiddleware } from 'redux';
import thunk from 'redux-thunk';
import reducers from '../reducers';
import logger from 'redux-logger';

// Connect our store to the reducers
const Store = createStore(reducers, applyMiddleware(thunk,logger));

export default Store;
