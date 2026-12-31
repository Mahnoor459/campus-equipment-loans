import {render,screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from '@/components/BookingForm';

test('booking form validates empty equipment and quantity',async()=>{
 const onSubmit=jest.fn();
 render(<BookingForm resources={[]} onSubmit={onSubmit}/>);
 await userEvent.click(screen.getByRole('button',{name:'Request equipment loan'}));
 expect(screen.getByRole('alert')).toHaveTextContent('Please choose equipment and enter a positive whole-number quantity.');
 expect(onSubmit).not.toHaveBeenCalled();
});
