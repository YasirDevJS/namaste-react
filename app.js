

/** 
<div id="parent">
    <div id="child">
        <h1>I'm h1 tag</h1>
        <h2>I'm h2 tag</h2>
    </div>
    <div id="child-2">
        <h1>I'm h1 tag</h1>
        <h2>I'm h2 tag</h2>
    </div>
    
</div>
 **/

// ReactELement is an Object. Its return object not a html tag


// Single Element render in root

const heading = React.createElement(
    "h1",
    {
        id: "heading",
        title: "Hello From React"
    },
    "Hello World From react!"
);

const singleELementRoot = ReactDOM.createRoot(document.getElementById("single_element_root"));
singleELementRoot.render(heading);



// nested elements render in root

const nestedElements = React.createElement(
    "div",
    { id: "parent" },
    [
        React.createElement(
            "div",
            { id: "child" },
            [
                React.createElement(
                    "h1",
                    {},
                    "I'm from h1 tag"
                ),
                React.createElement(
                    "h2",
                    {},
                    "I'm from h2 tag"
                ),
            ]

        ),

        React.createElement(
            "div",
            { id: "child-2" },
            [
                React.createElement(
                    "h1",
                    {},
                    "I'm from h1 tag"
                ),
                React.createElement(
                    "h2",
                    {},
                    "I'm from h2 tag"
                ),
            ]

        ),
    ]
);



const  nestedElementsRoot = ReactDOM.createRoot(document.getElementById("nested_elements_root"));

nestedElementsRoot.render(nestedElements);