import React, { useState } from &#39;react&#39;;

function Counter() {
const [count, setCount] = useState(0);
const handleIncrement = () =&gt; {
setCount(count + 1);
};
return (
&lt;div style={{ textAlign: &#39;center&#39;, marginTop: &#39;50px&#39; }}&gt;
&lt;h2&gt;React Counter using useState&lt;/h2&gt;
&lt;p style={{ fontSize: &#39;24px&#39; }}&gt;Count: {count}&lt;/p&gt;
&lt;button onClick={handleIncrement} style={{ fontSize: &#39;16px&#39;, padding: &#39;10px 20px&#39; }}&gt;
Increment
&lt;/button&gt;
&lt;/div&gt;
);
}

export default Counter;