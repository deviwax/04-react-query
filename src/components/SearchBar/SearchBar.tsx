import styles from './SearchBar.module.css';
import { useRef } from 'react';
import { toast } from 'react-hot-toast';

interface SearchBarProps {
    action: (searchQuery: string) => void;
}

const SearchBar = ({ action }: SearchBarProps) => {
    const formRef = useRef<HTMLFormElement>(null);
        const clientAction = (formData: FormData) => {
        const query = (formData.get('query') as string).trim();

        if (!query) {
            toast.error('Please enter a search term');
            return;
        }

        action(query);
        formRef.current?.reset()
    }

    return (
        <form action={clientAction} ref={formRef} className={styles.form}>
            <input 
                type="text"
                name="query"
                placeholder='Search for movies...'
                className={styles.input}
            />

            <button type="submit" className={styles.button}>Search</button>
        </form>
    );
};

export default SearchBar;