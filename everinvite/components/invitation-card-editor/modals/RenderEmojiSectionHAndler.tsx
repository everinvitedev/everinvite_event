import React, { useState, useMemo, useEffect } from 'react';
import { Box, Typography, Tab, Tabs } from '@mui/material';
import { emojiList } from './chat-modal';

const renderEmojiSectionHandler = useMemo(() => {
  return (
    <Box>
      <Tabs value={activeTab} onChange={handleTabChange} variant="scrollable" scrollButtons="auto">
        {Object.keys(emojiList).map((key, index) => (
          <Tab key={index} label={key} />
        ))}
      </Tabs>

      <Box sx={{ padding: '20px' }}>
        {Object.entries(emojiList).map(([key, value], index) => (
          <Box
            key={key}
            className="emoji-section"
            id={`section-${index}`}
            sx={{
              border: "1px solid",
              margin: "10px 0",
              padding: "20px",
              borderRadius: "8px",
              height: "120px",
              overflowY: "scroll",
            }}
          >
            <Typography variant="h6">{key}</Typography>
            {value?.map((_emoji, emojiIndex) => (
              <span
                key={emojiIndex}
                style={{
                  cursor: "pointer",
                  marginRight: "4px",
                }}
                onClick={() => onEmojiClick(_emoji)}
              >
                {_emoji}
              </span>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}, [emojiList, activeTab]);

export default renderEmojiSectionHandler;
