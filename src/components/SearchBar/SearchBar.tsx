
import styles from './SearchBar.module.css';
import type { FormEvent } from 'react';
import { toast } from 'react-hot-toast';

interface SearchBarProps {
    onSubmit: (searchQuery: string) => void;
}

const SearchBar = ({ onSubmit }: SearchBarProps) => {
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);
        const query = (formData.get('query') as string).trim();

        if (!query) {
            toast.error('Please enter a search term');
            return;
        }

        onSubmit(query);
        form.reset()
    };

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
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