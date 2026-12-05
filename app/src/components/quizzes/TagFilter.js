import Chip from '@/components/shared/Chip';
import ChipRow from '@/components/shared/ChipRow';

export default function TagFilter({tagNames, selectedTag, onSelectTag}) {
    return (
        <ChipRow>
            <Chip label="All" isSelected={selectedTag === null} onPress={() => onSelectTag(null)} />
            {tagNames.map((tagName) => (
                <Chip
                    key={tagName}
                    label={tagName}
                    isSelected={selectedTag === tagName}
                    onPress={() => onSelectTag(tagName)}
                />
            ))}
        </ChipRow>
    );
}
