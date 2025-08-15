import * as React from 'react';
import './App.css'
import { unstable_useNumberInput as useNumberInput } from '@mui/base/unstable_useNumberInput';
import {  styled } from '@mui/system';
import { unstable_useForkRef as useForkRef } from '@mui/utils';
import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
import Card from '@mui/material/Card';
import Typography from '@mui/material/Typography';
import {   useSelector , useDispatch } from 'react-redux';
import {sum , sub , mul , div} from './features/calculer/calculeSlice'
import { useState } from 'react';

const CustomNumberInput = React.forwardRef(function CustomNumberInput(props, ref) {
  const {
    getRootProps,
    getInputProps,
    getIncrementButtonProps,
    getDecrementButtonProps,
    focused,
  } = useNumberInput(props);

  const inputProps = getInputProps();

  // Make sure that both the forwarded ref and the ref returned from the getInputProps are applied on the input element
  inputProps.ref = useForkRef(inputProps.ref, ref);

  return (
    <StyledInputRoot {...getRootProps()} className={focused ? 'focused' : null}>
      <StyledStepperButton {...getIncrementButtonProps()} className="increment">
        ▴
      </StyledStepperButton>
      <StyledStepperButton {...getDecrementButtonProps()} className="decrement">
        ▾
      </StyledStepperButton>
      <StyledInputElement {...inputProps} />
    </StyledInputRoot>
  );
});



function App() {

const Result = useSelector((state)=>state.calc.Resulti);
const dispatch = useDispatch()
const [N1 , setN1] = useState(null)
const [N2 , setN2] = useState(null)


function handelchange(type){
  if(type === "+"){
dispatch( sum({N1:N1 , N2:N2}))

}
if(type === "-"){dispatch( sub({N1:N1 , N2:N2}))

}
if(type === "*"){dispatch( mul({N1:N1 , N2:N2}))
}

if(type === "/"){dispatch( div({N1:N1 , N2:N2}))
}
}









  return (
<>
<div id='contener'>
<div id='inputNumber' style={{margin: '20px'}}>

          <CustomNumberInput
        aria-label="Number input 1"
        placeholder="First number"
        value={N1}
        onChange={(e,v) => setN1(v)}

        
      
      
       
      />
</div >

<div id='inputNumber' style={{margin: '20px'}}>
      <CustomNumberInput
        aria-label="Number input 2"
        placeholder="Second number"
            value={N2}
        onChange={(e,v) => setN2(v)}
       />
</div>
 
    <ButtonGroup variant="outlined" aria-label="Operations" sx={{ margin: '20px' }}>
        <Button onClick={()=>handelchange("+")}  >+</Button>
        <Button onClick={()=>handelchange("-")}  >-</Button>
        <Button onClick={()=>handelchange("*")}  >*</Button>
        <Button onClick={()=>handelchange("/")}  >/</Button>
    </ButtonGroup>


    <Card sx={{ width:100, margin:"auto" }}>
       <Typography variant="h5" component="div">
      {Result}
       </Typography>

    </Card>

    </div>
</>
  );
}
export default App























const blue = {
  100: '#DAECFF',
  200: '#B6DAFF',
  400: '#3399FF',
  500: '#007FFF',
  600: '#0072E5',
  700: '#0059B2',
  900: '#003A75',
};

const grey = {
  50: '#ffffffff',
  100: '#ffffffff',
  200: '#DAE2ED',
  300: '#C7D0DD',
  400: '#043a8bff',
  500: '#66686bff',
  600: '#3d3f43ff',
  700: '#434D5B',
  800: '#7d6565ff',
  900: '#000000ff',
};

const StyledInputRoot = styled('div')(
  ({ theme }) => `
  font-family: 'IBM Plex Sans', sans-serif;
  font-weight: 400;
  border-radius: 8px;
  color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
  background: ${theme.palette.mode === 'dark' ? grey[900] : '#fff'};
  border: 1px solid ${theme.palette.mode === 'dark' ? grey[700] : grey[200]};
  box-shadow: 0 2px 4px ${
    theme.palette.mode === 'dark' ? 'rgba(0,0,0, 0.5)' : 'rgba(0,0,0, 0.05)'
  };
  display: grid;
  grid-template-columns: 1fr 19px;
  grid-template-rows: 1fr 1fr;
  overflow: hidden;
  column-gap: 8px;
  padding: 4px;

    &.focused {
      border-color: ${blue[400]};
      box-shadow: 0 0 0 3px ${theme.palette.mode === 'dark' ? blue[700] : blue[200]};

      & button:hover {
        background: ${blue[400]};
      }

      /* firefox */
      &:focus-visible {
        outline: 0;
    }
}
  `,
);

const StyledInputElement = styled('input')(
  ({ theme }) => `
  font-size: 0.875rem;
  font-family: inherit;
  font-weight: 400;
  line-height: 1.5;
  grid-column: 1/2;
  grid-row: 1/3;
  color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
  background: inherit;
  border: none;
  border-radius: inherit;
  padding: 8px 12px;
  margin : 20px
  outline: 0;
`,
);

const StyledStepperButton = styled('button')(
  ({ theme }) => `
  display: flex;
  flex-flow: row nowrap;
  justify-content: center;
  align-items: center;
  appearance: none;
  padding: 10;
  width: 19px;
  height: 10px;
  font-family: system-ui, sans-serif;
  font-size: 0.875rem;
  line-height: 1;
  box-sizing: border-box;
  background: ${theme.palette.mode === 'dark' ? grey[900] : '#fff'};
  border: 0;
  color: ${theme.palette.mode === 'dark' ? grey[300] : grey[900]};
  transition-property: all;
  transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  transition-duration: 120ms;

    &.increment {
      grid-column: 2/3;
      grid-row: 1/2;
      border-top-left-radius: 4px;
      border-top-right-radius: 4px;
      border: 1px solid;
      border-bottom: 0;
      border-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
      background: ${theme.palette.mode === 'dark' ? grey[900] : grey[50]};
      color: ${theme.palette.mode === 'dark' ? grey[200] : grey[900]};

      &:hover {
        cursor: pointer;
        color: #FFF;
        background: ${theme.palette.mode === 'dark' ? blue[600] : blue[500]};
        border-color: ${theme.palette.mode === 'dark' ? blue[400] : blue[600]};
      }
    }

    &.decrement {
      grid-column: 2/3;
      grid-row: 2/3;
      border-bottom-left-radius: 4px;
      border-bottom-right-radius: 4px;
      border: 1px solid;
      border-color: ${theme.palette.mode === 'dark' ? grey[800] : grey[200]};
      background: ${theme.palette.mode === 'dark' ? grey[900] : grey[50]};
      color: ${theme.palette.mode === 'dark' ? grey[200] : grey[900]};

      &:hover {
        cursor: pointer;
        color: #FFF;
        background: ${theme.palette.mode === 'dark' ? blue[600] : blue[500]};
        border-color: ${theme.palette.mode === 'dark' ? blue[400] : blue[600]};
      }
  }
  `,
);