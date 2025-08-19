import Sample from "./Sample";
import {render,screen} from '@testing-library/react';
test("render name in sample component",()=>{
    render(<Sample name='maruthu'/>)
    const h=screen.getByText("welcome maruthu");
    expect(h).toBeInTheDocument();
})