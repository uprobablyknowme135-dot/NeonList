import React from 'react';
import PlaceholderPage from '../components/PlaceholderPage';

interface CollaborationPageProps {
  navigation: any;
}

const CollaborationPage: React.FC<CollaborationPageProps> = ({ navigation }) => {
  return (
    <PlaceholderPage
      pageTitle={"Collaborative Sharing"}
      pageName={"collaboration"}
      componentName="CollaborationPage"
      description={"Real-time shared list editing so multiple people can edit the same list live."}
      suggestedPrompt={"Add real-time collaborative list editing: store lists in a shared cloud database, let a user invite others via a link, and sync item changes (add/edit/check off) live between all participants' devices using websockets or a realtime backend"}
    />
  );
};

export default CollaborationPage;
