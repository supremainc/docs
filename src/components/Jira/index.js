import Link from '@docusaurus/Link';

export default function Jira({num, bss}) {
    let jiraLink;
    if (num) {
        jiraLink = 'https://supremainc.atlassian.net/browse/' + num;
        return (
            <Link to={jiraLink} target="_blank" className="jira-link">
            [{num}]
            </Link>
        )
    } else {
        return <span className="jira-link">[{bss}]</span>;
    }
}