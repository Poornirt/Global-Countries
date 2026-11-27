import { Text, View, TextInput } from 'react-native';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrent } from '../../../rtk/quizSlice'; // adjust ../ levels
import { RootState } from '../../../rtk/state/store';
import { Button } from '@/components/Button';


const normalize = (text: string) =>
    text
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9 ]/g, '')
        .trim()
        .toLowerCase();


export default function RandomCountriesScreen() {
    const dispatch = useDispatch();
    const countries = useSelector((state: RootState) => state.quiz.countries);
    const current = useSelector((state: RootState) => state.quiz.current);
    const [answer, setAnswer] = useState<string>('')
    const [result, setResult] = useState<string>('')

    const pickRandom = () => {
        if (countries.length === 0) return;
        const random = countries[Math.floor(Math.random() * countries.length)];
        dispatch(setCurrent(random));
    }

    useEffect(() => {
        if (countries.length > 0) {
            pickRandom();
        }
    }, [countries]);

    const checkAnswer = () => {
        if (!current) return;
        if (normalize(answer) === normalize(current.name)) {
            setResult('Correct!');
        } else {
            setResult(`Wrong. It was ${current.name}`);
        }
    }

    const handleNext = () => {
        setAnswer('');
        setResult('');
        pickRandom();
    };

    if (countries.length === 0) {
        return (
            <View>
                <Text>Open the Countries tab first to load the list.</Text>
            </View>
        );
    }

    return (
        <View>
            <Text style={{ fontSize: 96 }}>{current?.emoji}</Text>
            <TextInput
                value={answer}
                onChangeText={setAnswer}
                onSubmitEditing={checkAnswer}
                placeholder="Type the country name"
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="done"
                style={{
                    borderWidth: 1,
                    borderColor: '#999',
                    borderRadius: 8,
                    padding: 10,
                    width: '100%',
                    marginVertical: 12,
                }}
            />
            <View style={{ gap: 12 }}>
                <Button title="Check" onPress={checkAnswer} />
                <Button title="Next" onPress={handleNext} />
            </View>

            <Text style={{ fontSize: 18, marginVertical: 12, alignContent: 'center' }}>{result}</Text>
        </View >
    );
}