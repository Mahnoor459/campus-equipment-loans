import {render,screen} from '@testing-library/react';
import ResourceCard from '@/components/ResourceCard';
const resource={id:'eq-101',name:'Digital Oscilloscope',description:'Digital waveform testing equipment',category:'Electronics',availableUnits:6,totalUnits:8};
test('resource card displays equipment availability and detail link',()=>{
 render(<ResourceCard resource={resource}/>);
 expect(screen.getByRole('heading',{name:'Digital Oscilloscope'})).toBeInTheDocument();
 expect(screen.getByText('6 available')).toBeInTheDocument();
 expect(screen.getByRole('link',{name:'View details →'})).toHaveAttribute('href','/resources/eq-101');
});
