import React, { useState } from &#39;react&#39;;
import &#39;./App.css&#39;;
function App() {
const [formData, setFormData] = useState({
name: &#39;&#39;,
email: &#39;&#39;,
message: &#39;&#39;
});
const handleChange = (e) =&gt; {
const { name, value } = e.target;
setFormData(prevState =&gt; ({
...prevState,
[name]: value
}));
};
const handleSubmit = (e) =&gt; {
e.preventDefault();

alert(`Form submitted:\nName: ${formData.name}\nEmail: ${formData.email}\nMessage:
${formData.message}`);
setFormData({ name: &#39;&#39;, email: &#39;&#39;, message: &#39;&#39; }); // Reset form
};

return (
&lt;div className=&quot;form-container&quot;&gt;
&lt;h2&gt;Contact Form&lt;/h2&gt;
&lt;form onSubmit={handleSubmit}&gt;
&lt;label&gt;Name:&lt;/label&gt;
&lt;input
type=&quot;text&quot;
name=&quot;name&quot;
value={formData.name}
onChange={handleChange}
required
/&gt;
&lt;label&gt;Email:&lt;/label&gt;
&lt;input
type=&quot;email&quot;
name=&quot;email&quot;
value={formData.email}
onChange={handleChange}
required
/&gt;

&lt;label&gt;Message:&lt;/label&gt;

&lt;textarea
name=&quot;message&quot;
value={formData.message}
onChange={handleChange}
required
&gt;&lt;/textarea&gt;
&lt;button type=&quot;submit&quot;&gt;Submit&lt;/button&gt;
&lt;/form&gt;
&lt;/div&gt;
);
}
export default App;