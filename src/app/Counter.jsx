
import useCounterStore from './Counterstore.jsx';
import Button from '../Components/Button.jsx'; '../Components/Button.jsx'
const CounterApp = () => {
    const {count, increment, reset, decrement} = useCounterStore();
    return (
        <div className='flex flex-col items-center gap-4 p-6 bg-black rounded-lg shadow-md'>
            <Button onClick={increment}>Increment</Button>
            <Button variant='decrement' onClick={decrement}>Decrement</Button>
            <Button variant = 'reset' onClick={reset}>Reset</Button>
            <h3 className='text-2xl text-white font-bold text-center'>Count: {count}</h3>
        </div>
    );
};
export default CounterApp;
