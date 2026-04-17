// <Counter initCo9unt = {5} />
'use client'
import type React from "react"
import { useEffect, useRef, useState, type ChangeEvent } from "react"

type CounterProps = {
    initCount: number
}
//function Counter(props: CounterProps) {}
const Counter: React.FC<CounterProps> = ({initCount}) => {

    const [count, setCount] =useState(initCount);
    const clickCount = useRef(0);

    useEffect(() => {
        console.log("Counter mounted with count: ", count);        
    }, [count]);


    function inc() {
        console.log("inc invoked....");
        //setCount(count+1)
        //setCount((count) => count + 1);
        setCount((count) => count + 1);
        //console.log("inc invoked...", count)
        clickCount.current++;
        console.log("clickCount: ", clickCount.current);
    }

    function dec() {
        console.log("inc invoked....");
        //setCount(count-1)
        //((count) => count - 1);
        setCount((count) => count - 1);
        console.log("dec invoked...", count)
    } 

    function handleChange(event:ChangeEvent<HTMLInputElement>) {
        setCount(event.target.valueAsNumber)
    }
    return (
        <div>
            <h4> Count : {count}</h4>
            <div>
                <button onClick={inc}>++</button> &nbsp;
                <button onClick={dec}>--</button>
                <div>
                    <input type="number" placeholder="Count" value={count} 
                        onChange={handleChange}/>
                </div>
            </div>
        </div>
    )
}
export default Counter;